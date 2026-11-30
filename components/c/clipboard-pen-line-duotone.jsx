import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sr_5mg6uz.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/s/s820mbb7w.css';
import '../../css/v/vbfoi-bij.css';
import '../../css/c/cuymrbcbu.css';
import '../../css/o/o648647cb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sr_5mg6uz"/><path class="to9rd8bqg"/><path class="s820mbb7w"/><path class="to9rd8bqg"/><path class="vbfoi-bij"/><path class="cuymrbcbu"/><path class="o648647cb"/><path class="s820mbb7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clipboard-pen-line-duotone"} {...others} />);
}

export default Component;
