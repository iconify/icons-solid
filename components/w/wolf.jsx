import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/kh-qg91fm.css';
import '../../css/z/zgol9ha-f.css';
import '../../css/w/wjhg1426q.css';
import '../../css/w/ww1nvcbtm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="kh-qg91fm"/><path class="zgol9ha-f"/><circle class="wjhg1426q"/><circle class="ww1nvcbtm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wolf"} {...others} />);
}

export default Component;
