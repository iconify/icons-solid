import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/bbqwezapg.css';
import '../../css/g/gt0phzxpq.css';
import '../../css/s/szcq0abbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="bbqwezapg"/><path class="gt0phzxpq"/><path class="szcq0abbq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bag"} {...others} />);
}

export default Component;
