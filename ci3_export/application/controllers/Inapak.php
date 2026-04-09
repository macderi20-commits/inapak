<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Inapak extends CI_Controller {

    public function __construct() {
        parent::__construct();
        $this->load->library('session');
        $this->load->helper('url');
        // $this->load->model('Audit_model'); // Uncomment if model is ready
    }

    private function check_login() {
        if (!$this->session->userdata('logged_in')) {
            redirect('inapak/login');
        }
    }

    public function index() {
        $this->check_login();
        $data['title'] = 'Dashboard - INAPAK';
        $data['page'] = 'dashboard';
        $this->load->view('layout/wrapper', $data);
    }

    public function login() {
        if ($this->session->userdata('logged_in')) {
            redirect('inapak');
        }
        $this->load->view('login');
    }

    public function auth() {
        $username = $this->input->post('username');
        $password = $this->input->post('password');
        $role = $this->input->post('role');

        // Simple mock auth logic
        if ($username && $password) {
            $session_data = array(
                'username' => $username,
                'role' => $role,
                'logged_in' => TRUE
            );
            $this->session->set_userdata($session_data);
            redirect('inapak');
        } else {
            $this->session->set_flashdata('error', 'Invalid login credentials');
            redirect('inapak/login');
        }
    }

    public function logout() {
        $this->session->sess_destroy();
        redirect('inapak/login');
    }

    public function ami() {
        $this->check_login();
        $data['title'] = 'Pelaksanaan AMI - INAPAK';
        $data['page'] = 'ami';
        $this->load->view('layout/wrapper', $data);
    }

    public function akreditasi() {
        $this->check_login();
        $data['title'] = 'Assesmen LAM - INAPAK';
        $data['page'] = 'akreditasi';
        $this->load->view('layout/wrapper', $data);
    }

    public function iso() {
        $this->check_login();
        $data['title'] = 'Audit ISO - INAPAK';
        $data['page'] = 'iso';
        $this->load->view('layout/wrapper', $data);
    }

    public function djpl() {
        $this->check_login();
        $data['title'] = 'Approval DJPL - INAPAK';
        $data['page'] = 'djpl';
        $this->load->view('layout/wrapper', $data);
    }

    public function spm() {
        $this->check_login();
        $data['title'] = 'Manajemen SPM - INAPAK';
        $data['page'] = 'spm';
        $this->load->view('layout/wrapper', $data);
    }

    public function rtm() {
        $this->check_login();
        $data['title'] = 'RTM & Laporan - INAPAK';
        $data['page'] = 'rtm';
        $this->load->view('layout/wrapper', $data);
    }
}
