import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/on5zrxi7y.css';
import '../../css/x/xrygmlbkd.css';
import '../../css/s/scrjrq4pb.css';
import '../../css/e/ezbp2m0pf.css';
import '../../css/h/h2g27lb-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="on5zrxi7y"/><path class="xrygmlbkd"/><path class="scrjrq4pb"/><path class="ezbp2m0pf"/><path class="h2g27lb-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide-extended:bug-stop-duotone"} {...others} />);
}

export default Component;
