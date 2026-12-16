import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lt5xwl8wq.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/e/e7o7s3bxp.css';
import '../../css/s/scgmyi7zz.css';
import '../../css/l/ly-c5l1yh.css';
import '../../css/f/fx_kd7j5c.css';
import '../../css/h/hi5z8abhe.css';
import '../../css/l/ln8qoabkf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="lt5xwl8wq wm-deco"/><path class="vze4wuf6n wm-deco"/><ellipse class="e7o7s3bxp wm-k"/><ellipse class="scgmyi7zz wm-k"/><circle class="ly-c5l1yh wm-k"/><path class="fx_kd7j5c wm-k"/><path class="hi5z8abhe wm-a"/><circle class="ln8qoabkf wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ant-blueprint"} {...others} />);
}

export default Component;
