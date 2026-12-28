import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/ofhv-rfpo.css';
import '../../css/m/m_bky9azq.css';
import '../../css/t/tvbr53n9u.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ofhv-rfpo"/><path class="m_bky9azq"/><path class="tvbr53n9u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:forward"} {...others} />);
}

export default Component;
