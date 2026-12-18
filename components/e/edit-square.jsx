import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/g3sa_jb8y.css';
import '../../css/d/d14axfbvs.css';
import '../../css/m/mmz6kwbqp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="g3sa_jb8y"/><path class="d14axfbvs"/><path class="mmz6kwbqp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:edit-square"} {...others} />);
}

export default Component;
