import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/og1e8fbxj.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/erxlvub2b.css';
import '../../css/w/wbtw5huqz.css';
import '../../css/g/gcu9jprdw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="og1e8fbxj secondary"/><g class="dt0cm9dhy primary"><path class="erxlvub2b"/><path class="wbtw5huqz"/><path class="gcu9jprdw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:php-duo"} {...others} />);
}

export default Component;
