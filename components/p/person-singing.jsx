import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g-9omrbch.css';
import '../../css/d/dxh3nob2y.css';
import '../../css/u/uhm5_9bjd.css';
import '../../css/r/rhhu2drao.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g-9omrbch"/><circle class="dxh3nob2y"/><circle class="uhm5_9bjd"/><path class="rhhu2drao"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:person-singing"} {...others} />);
}

export default Component;
