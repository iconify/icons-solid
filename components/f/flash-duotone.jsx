import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mmgh7ud6i.css';
import '../../css/l/lguq2oa1a.css';
import '../../css/s/s_8kazbqk.css';
import '../../css/v/vm-3mxb3d.css';
import '../../css/g/gxznypb4f.css';
import '../../css/j/jg1jkac6y.css';
import '../../css/o/o7c9iqh9u.css';
import '../../css/x/xwrgyvlkw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mmgh7ud6i"/><path class="lguq2oa1a"/><path class="s_8kazbqk"/><path class="vm-3mxb3d"/></g><path class="gxznypb4f"/><path class="jg1jkac6y"/><path class="o7c9iqh9u"/><path class="xwrgyvlkw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-duotone"} {...others} />);
}

export default Component;
