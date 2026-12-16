import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tj_p-4bbt.css';
import '../../css/y/ylf3h2g2v.css';
import '../../css/v/vfcsmhbua.css';
import '../../css/o/o6on76xmo.css';
import '../../css/q/qp4cr9rlt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="tj_p-4bbt wm-shadow"/><path class="wm-shadow ylf3h2g2v"/><path class="vfcsmhbua"/><path class="o6on76xmo"/><path class="qp4cr9rlt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:tent"} {...others} />);
}

export default Component;
