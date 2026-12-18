import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ngscdw6ji.css';
import '../../css/a/a-eszjl4b.css';
import '../../css/t/tkcqj95dn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ngscdw6ji"/><path class="a-eszjl4b"/><path class="tkcqj95dn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-minus"} {...others} />);
}

export default Component;
