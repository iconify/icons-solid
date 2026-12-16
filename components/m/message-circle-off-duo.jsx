import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sxoooq6dl.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/b/bg1gi7bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sxoooq6dl"/><path class="qr4ochb5c wm-s"/><path class="bg1gi7bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-circle-off-duo"} {...others} />);
}

export default Component;
