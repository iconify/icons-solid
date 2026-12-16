import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/g/g7k9aw3wb.css';
import '../../css/x/xxmqjjbud.css';
import '../../css/t/tq7e0bb3t.css';
import '../../css/q/qduuesbil.css';
import '../../css/u/uolqbvbsx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="g7k9aw3wb"/><path class="xxmqjjbud"/><path class="tq7e0bb3t"/><path class="qduuesbil"/><path class="uolqbvbsx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:folder-sync"} {...others} />);
}

export default Component;
