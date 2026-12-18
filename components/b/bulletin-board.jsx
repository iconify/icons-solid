import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y1fdzvbxq.css';
import '../../css/t/t8ezzpbbu.css';
import '../../css/h/hrflyqh8w.css';
import '../../css/b/bf2oydnmf.css';
import '../../css/w/wk0rpfebq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="y1fdzvbxq"/><rect class="t8ezzpbbu"/><path class="hrflyqh8w"/><circle class="bf2oydnmf"/><circle class="wk0rpfebq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bulletin-board"} {...others} />);
}

export default Component;
