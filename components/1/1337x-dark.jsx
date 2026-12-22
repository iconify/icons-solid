import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ol52uq4qf.css';
import '../../css/q/qtfcxlbrn.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ol52uq4qf"/><path class="qtfcxlbrn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:1337x-dark"} {...others} />);
}

export default Component;
