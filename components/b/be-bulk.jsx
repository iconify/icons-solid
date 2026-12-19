import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ahtgfpzda.css';
import '../../css/g/g6iguh9sm.css';
import '../../css/q/qvornybxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ahtgfpzda"/><path class="g6iguh9sm"/><path class="qvornybxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:be-bulk"} {...others} />);
}

export default Component;
