import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mk-glsbmi.css';
import '../../css/o/ounjvng4s.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="mk-glsbmi"/><path class="ounjvng4s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:webssh"} {...others} />);
}

export default Component;
