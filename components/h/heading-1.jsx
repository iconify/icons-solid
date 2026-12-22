import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/h/h9jkxz72a.css';
import '../../css/n/nz9opja6b.css';
import '../../css/v/v7_ijkbao.css';
import '../../css/h/h9lf3abrr.css';
import '../../css/p/pgmw1eegp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="h9jkxz72a"/><path class="nz9opja6b"/><path class="v7_ijkbao"/><path class="h9lf3abrr"/><path class="pgmw1eegp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:heading-1"} {...others} />);
}

export default Component;
