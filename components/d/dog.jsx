import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnfiujkpj.css';
import '../../css/l/lldm9p3-m.css';
import '../../css/s/sg8kxys6c.css';
import '../../css/m/mmm3imb2l.css';
import '../../css/j/jfdnaug-c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tnfiujkpj"/><path class="lldm9p3-m"/><circle class="sg8kxys6c"/><circle class="mmm3imb2l"/><path class="jfdnaug-c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dog"} {...others} />);
}

export default Component;
