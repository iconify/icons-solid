import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xdsar156a.css';
import '../../css/h/hrpif6bxm.css';
import '../../css/h/hap16bcom.css';
import '../../css/s/sh-xo7b8e.css';
import '../../css/v/vdf_btrch.css';
import '../../css/p/pn0irlnpj.css';
import '../../css/z/zkpomvbpe.css';
import '../../css/v/v5xlhsbsf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xdsar156a"/><path class="hrpif6bxm"/><path class="hap16bcom"/><path class="sh-xo7b8e wm-shine"/><path class="vdf_btrch wm-k"/><path class="pn0irlnpj wm-a"/><path class="zkpomvbpe"/><path class="v5xlhsbsf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:thermometer-snowflake"} {...others} />);
}

export default Component;
