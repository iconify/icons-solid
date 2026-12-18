import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c4l9_i_3i.css';
import '../../css/m/mbiqqvbtr.css';
import '../../css/r/rhh1wqb3y.css';
import '../../css/s/sbk5uyvtd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c4l9_i_3i"/><circle class="mbiqqvbtr"/><rect class="rhh1wqb3y"/><path class="sbk5uyvtd"/><line x1="18.25" x2="16" y1="17.75" y2="6"/><line x1="14.25" x2="17.5" y1="6" y2="6"/><line x1="7.25" x2="7.25" y1="4.5" y2="7"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delivery-moped"} {...others} />);
}

export default Component;
