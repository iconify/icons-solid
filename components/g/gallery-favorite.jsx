import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/br1-_bbeu.css';
import '../../css/t/tk1fo6bip.css';
import '../../css/m/mydt7cn4c.css';
import '../../css/g/gjl19fbpb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="br1-_bbeu"/><path class="tk1fo6bip"/><path class="mydt7cn4c"/><path class="gjl19fbpb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gallery-favorite"} {...others} />);
}

export default Component;
