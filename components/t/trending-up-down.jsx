import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xn7eohbvc.css';
import '../../css/v/viqs91bng.css';
import '../../css/i/id8hbptmx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wm-k xn7eohbvc"/><path class="viqs91bng wm-a"/><path class="id8hbptmx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:trending-up-down"} {...others} />);
}

export default Component;
