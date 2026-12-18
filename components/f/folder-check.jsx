import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_47mpi9f.css';
import '../../css/n/ndr-99iky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x_47mpi9f"/><path class="ndr-99iky"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-check"} {...others} />);
}

export default Component;
