import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/y/y6eukxbxd.css';
import '../../css/y/yltbixb_u.css';
import '../../css/v/vmln8oign.css';
import '../../css/r/rt19ibc_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="y6eukxbxd"/><path class="yltbixb_u"/><path class="vmln8oign"/><path class="rt19ibc_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grid-3x3"} {...others} />);
}

export default Component;
