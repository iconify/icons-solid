import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cfaab4b5u.css';
import '../../css/p/puxuo_b7l.css';
import '../../css/w/won7mvwkf.css';
import '../../css/o/opd7-jwhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cfaab4b5u"/><path class="puxuo_b7l"/><path class="won7mvwkf"/><path class="opd7-jwhq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hash"} {...others} />);
}

export default Component;
