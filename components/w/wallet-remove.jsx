import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-iryh9cj.css';
import '../../css/c/cwzpbzb4n.css';
import '../../css/a/asyzpybaf.css';
import '../../css/c/c1fibs6ay.css';
import '../../css/u/uh-lmo2ww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e-iryh9cj"/><path class="cwzpbzb4n"/><path class="asyzpybaf"/><path class="c1fibs6ay"/><path class="uh-lmo2ww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wallet-remove"} {...others} />);
}

export default Component;
