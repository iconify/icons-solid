import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zks_122fj.css';
import '../../css/k/k06_o6u8a.css';
import '../../css/g/gnag09bxp.css';
import '../../css/v/v_6oumbep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="zks_122fj"><path class="k06_o6u8a wm-shadow"/><path class="gnag09bxp wm-k"/><path class="v_6oumbep wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:paisley"} {...others} />);
}

export default Component;
