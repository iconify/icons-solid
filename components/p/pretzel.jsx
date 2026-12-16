import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/o/o6jlpcb5n.css';
import '../../css/i/itf29iwhn.css';
import '../../css/j/jqe29e9zu.css';
import '../../css/q/qeh39ybml.css';
import '../../css/g/gmwf64byv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="o6jlpcb5n wm-shadow"/><path class="itf29iwhn"/><path class="jqe29e9zu"/><path class="qeh39ybml"/><path class="gmwf64byv wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:pretzel"} {...others} />);
}

export default Component;
