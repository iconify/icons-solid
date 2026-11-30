import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/le210ygqa.css';
import '../../css/h/hzjsb0bhp.css';
import '../../css/c/cdq6uyb3f.css';
import '../../css/n/nbsvcpq2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="le210ygqa"/><path class="hzjsb0bhp"/><path class="cdq6uyb3f"/><path class="nbsvcpq2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gamepad"} {...others} />);
}

export default Component;
