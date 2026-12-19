import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uf8g7wprl.css';
import '../../css/j/jig8jqb4n.css';
import '../../css/b/bieh8y2_z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uf8g7wprl"/><path class="jig8jqb4n"/><path class="bieh8y2_z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-bulk"} {...others} />);
}

export default Component;
