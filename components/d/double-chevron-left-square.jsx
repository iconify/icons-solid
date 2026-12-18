import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/v/vtkj4kt1g.css';
import '../../css/l/l52r6yblj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="vtkj4kt1g"/><path class="l52r6yblj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:double-chevron-left-square"} {...others} />);
}

export default Component;
