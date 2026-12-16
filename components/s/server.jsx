import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x-vki7b2z.css';
import '../../css/m/m6a3e3btz.css';
import '../../css/q/qrhualbby.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="x-vki7b2z"/><rect class="m6a3e3btz"/><path class="qrhualbby"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"meteor-icons:server"} {...others} />);
}

export default Component;
