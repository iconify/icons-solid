import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/m/m1jw2lb7k.css';
import '../../css/v/vo0qp8q-f.css';
import '../../css/q/q_8zq0bfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="m1jw2lb7k"/><path class="vo0qp8q-f"/><path class="q_8zq0bfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sun-ai"} {...others} />);
}

export default Component;
