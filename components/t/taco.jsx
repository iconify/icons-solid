import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/se9-_nbzu.css';
import '../../css/k/k8429urck.css';
import '../../css/g/g90a_nsxh.css';
import '../../css/b/bzqj2unpi.css';
import '../../css/k/kgmwt8b2q.css';
import '../../css/f/f3hzefb7a.css';
import '../../css/c/cgy_oiabh.css';
import '../../css/n/n9uqjkbbm.css';
import '../../css/v/vmi-y5b_i.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="se9-_nbzu wm-shadow"/><path class="k8429urck wm-k"/><path class="g90a_nsxh wm-k"/><path class="bzqj2unpi wm-k"/><path class="kgmwt8b2q wm-k"/><path class="f3hzefb7a wm-k"/><path class="cgy_oiabh wm-shine"/><path class="n9uqjkbbm wm-a"/><path class="vmi-y5b_i wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:taco"} {...others} />);
}

export default Component;
