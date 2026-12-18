import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y6lraxwog.css';
import '../../css/i/ixngpbbvm.css';
import '../../css/l/lxqdbpbzn.css';
import '../../css/s/smb-jnhdg.css';
import '../../css/b/b-sowbcnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y6lraxwog"/><path class="ixngpbbvm"/><path class="lxqdbpbzn"/><path class="smb-jnhdg"/><path class="b-sowbcnx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:audio-lines"} {...others} />);
}

export default Component;
