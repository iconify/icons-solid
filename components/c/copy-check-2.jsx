import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/hhua-gz3s.css';
import '../../css/f/fsn1tzu7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="hhua-gz3s"/><path class="fsn1tzu7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:copy-check-2"} {...others} />);
}

export default Component;
