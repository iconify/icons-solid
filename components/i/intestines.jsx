import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/abxq94j6r.css';
import '../../css/g/gdue4wblw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="abxq94j6r"/><path class="gdue4wblw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:intestines"} {...others} />);
}

export default Component;
