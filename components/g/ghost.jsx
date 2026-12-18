import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/cwa4l9h-e.css';
import '../../css/x/xy325ib_m.css';
import '../../css/e/e6xhypi4m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="cwa4l9h-e"/><path class="xy325ib_m"/><path class="e6xhypi4m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ghost"} {...others} />);
}

export default Component;
