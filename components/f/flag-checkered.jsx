import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m6-k53ult.css';
import '../../css/u/un_cibb0t.css';
import '../../css/w/w_jlqvboe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="m6-k53ult"/><path class="un_cibb0t wm-k"/><path class="w_jlqvboe wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:flag-checkered"} {...others} />);
}

export default Component;
