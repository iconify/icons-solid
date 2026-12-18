import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/c/c7vuu2b2q.css';
import '../../css/k/k43r6ilki.css';
import '../../css/u/u-nuvd15p.css';
import '../../css/b/baolcjriq.css';
import '../../css/f/f7duh894v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="c7vuu2b2q"/><path class="k43r6ilki"/><path class="u-nuvd15p"/><path class="baolcjriq"/><path class="f7duh894v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:braces"} {...others} />);
}

export default Component;
