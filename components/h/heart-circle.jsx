import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/to-5kdesz.css';
import '../../css/m/mr7nrsbyi.css';
import '../../css/u/uz8dwnbpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="to-5kdesz"><path class="mr7nrsbyi"/><path class="uz8dwnbpf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-circle"} {...others} />);
}

export default Component;
