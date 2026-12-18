import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/j/jp6rybboe.css';
import '../../css/r/riucvdbbk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrfkiabvu"/><circle class="jp6rybboe"/><path class="riucvdbbk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:folder-users"} {...others} />);
}

export default Component;
