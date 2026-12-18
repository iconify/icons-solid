import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i5ruhlb9z.css';
import '../../css/o/ok98w9teo.css';
import '../../css/m/msz3l99dz.css';
import '../../css/n/n79pywbhb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="i5ruhlb9z"/><rect class="ok98w9teo"/><rect class="msz3l99dz"/><circle class="n79pywbhb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nas"} {...others} />);
}

export default Component;
