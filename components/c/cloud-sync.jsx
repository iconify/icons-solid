import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/s/skvq15bjf.css';
import '../../css/q/q6k6wnbfh.css';
import '../../css/r/rbausybps.css';
import '../../css/y/ysx9gtbdz.css';
import '../../css/g/gv7mlw2ge.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="skvq15bjf"/><path class="q6k6wnbfh"/><path class="rbausybps"/><path class="ysx9gtbdz"/><path class="gv7mlw2ge"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-sync"} {...others} />);
}

export default Component;
