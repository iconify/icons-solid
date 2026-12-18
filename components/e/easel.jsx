import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yqftlwbbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="yqftlwbbo"/><line x1="12" x2="12" y1="2.75" y2="5.5"/><line x1="3.5" x2="20.5" y1="15.5" y2="15.5"/><line x1="7.5" x2="5.5" y1="15.5" y2="21"/><line x1="16.5" x2="18.5" y1="15.5" y2="21"/><line x1="12" x2="12" y1="15.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:easel"} {...others} />);
}

export default Component;
