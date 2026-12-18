import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvif07b4t.css';
import '../../css/n/no_6v3b8t.css';
import '../../css/b/b3a858gct.css';
import '../../css/l/lihutcbpk.css';
import '../../css/h/hi36oub3t.css';
import '../../css/e/efpiyaclz.css';
import '../../css/c/cusfigbir.css';
import '../../css/b/bdywjzbwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="nvif07b4t"/><path class="no_6v3b8t"/><circle class="b3a858gct"/><circle class="lihutcbpk"/><circle class="hi36oub3t"/><circle class="efpiyaclz"/><circle class="cusfigbir"/><circle class="bdywjzbwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:background-blur"} {...others} />);
}

export default Component;
