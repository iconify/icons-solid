import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lt8bi7bax.css';
import '../../css/g/gw4wumb4q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><circle class="lt8bi7bax"/><rect class="gw4wumb4q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:toggle-right"} {...others} />);
}

export default Component;
