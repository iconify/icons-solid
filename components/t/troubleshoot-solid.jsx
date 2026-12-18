import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a-u691bzm.css';
import '../../css/i/iq2a2pb-c.css';
import '../../css/h/her0t3o9a.css';
import '../../css/q/q6ucmtmlh.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="a-u691bzm"/><path class="iq2a2pb-c"/><path class="her0t3o9a"/><path class="q6ucmtmlh"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:troubleshoot-solid"} {...others} />);
}

export default Component;
