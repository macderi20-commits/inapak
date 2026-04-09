<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Audit_model extends CI_Model {

    public function __construct() {
        parent::__construct();
        $this->load->database();
    }

    public function get_all_audits() {
        return $this->db->get('audits')->result_array();
    }

    public function get_audit_by_id($id) {
        return $this->db->get_where('audits', array('id' => $id))->row_array();
    }

    public function insert_audit($data) {
        return $this->db->insert('audits', $data);
    }

    public function update_audit($id, $data) {
        $this->db->where('id', $id);
        return $this->db->update('audits', $data);
    }

    public function delete_audit($id) {
        $this->db->where('id', $id);
        return $this->db->delete('audits');
    }

    // Mapping logic
    public function get_mapped_questions() {
        $this->db->select('questions.*, standards.name as standard_name');
        $this->db->from('questions');
        $this->db->join('standards', 'standards.id = questions.standard_id');
        return $this->db->get()->result_array();
    }
}
