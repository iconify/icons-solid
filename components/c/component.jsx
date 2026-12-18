import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/zzpwdmbdo.css';
import '../../css/c/cidikfavb.css';
import '../../css/b/bo4u9nbst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="zzpwdmbdo"/><path class="cidikfavb"/><path class="bo4u9nbst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:component"} {...others} />);
}

export default Component;
