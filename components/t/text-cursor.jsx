import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/ttg452bci.css';
import '../../css/g/gokxx7vpb.css';
import '../../css/m/m8pt0ybxd.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="ttg452bci"/><path class="gokxx7vpb"/><path class="m8pt0ybxd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:text-cursor"} {...others} />);
}

export default Component;
