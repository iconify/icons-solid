import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nnusl4q2g.css';
import '../../css/a/a-mwrrb_i.css';
import '../../css/a/ar5-eob4l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nnusl4q2g"/><path class="a-mwrrb_i"/><path class="ar5-eob4l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:locker"} {...others} />);
}

export default Component;
