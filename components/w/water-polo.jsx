import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tad-gqqbr.css';
import '../../css/k/k9c0jbc6e.css';
import '../../css/w/w76keffup.css';
import '../../css/z/zhw4ml5wq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="tad-gqqbr"/><path class="k9c0jbc6e"/><circle class="w76keffup"/><path class="zhw4ml5wq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:water-polo"} {...others} />);
}

export default Component;
