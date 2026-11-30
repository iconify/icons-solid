import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e7pgrp-wx.css';
import '../../css/a/a5tok70xs.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/o/o1a_9emmk.css';
import '../../css/i/ivv_5yb9r.css';
import '../../css/i/i_5ai5b-y.css';
import '../../css/a/a3cy5d2vd.css';
import '../../css/g/g3uzzqird.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e7pgrp-wx"/><path class="a5tok70xs"/><path class="xhoh5ub6f"/><path class="o1a_9emmk"/><path class="ivv_5yb9r"/><path class="i_5ai5b-y"/><path class="a3cy5d2vd"/><path class="g3uzzqird"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:fold-horizontal"} {...others} />);
}

export default Component;
