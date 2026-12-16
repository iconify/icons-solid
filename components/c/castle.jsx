import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/au_-fxele.css';
import '../../css/b/bu488irqx.css';
import '../../css/h/h5tykrf2s.css';
import '../../css/d/dxveczbaj.css';
import '../../css/x/xlm7qtv_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="au_-fxele wm-shadow"/><path class="bu488irqx wm-shadow"/><path class="h5tykrf2s"/><path class="dxveczbaj"/><path class="xlm7qtv_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:castle"} {...others} />);
}

export default Component;
