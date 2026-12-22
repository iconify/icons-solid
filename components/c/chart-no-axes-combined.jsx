import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/a/a6wc8ibbe.css';
import '../../css/a/alfjucc3d.css';
import '../../css/b/ba31vzb8u.css';
import '../../css/u/ubp1tg6lb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="a6wc8ibbe"/><path class="alfjucc3d"/><path class="ba31vzb8u"/><path class="ubp1tg6lb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:chart-no-axes-combined"} {...others} />);
}

export default Component;
