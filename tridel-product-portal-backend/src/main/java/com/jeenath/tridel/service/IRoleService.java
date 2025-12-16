package com.jeenath.tridel.service;

import com.jeenath.tridel.model.Role;
import com.jeenath.tridel.model.User;

import java.util.List;

public interface IRoleService {

    List<Role> getRoles();
    Role createRole(Role theRole);
    void deleteRole(Long id);
    User removeUserFromRole(Long userId, Long roleId);
    User assignRoleToUser(Long userId, Long roleId);
    Role removeAllUsersFromRole(Long roleId);

}
