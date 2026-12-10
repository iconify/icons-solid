import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';

const viewBox = {"width":24,"height":24};
const content = `<style>.cmm5izbce {
  fill: currentColor;
  d: path("M5.5 13a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m3.354 4.147a.5.5 0 0 0-.708 0L5.5 19.793l-2.646-2.646a.5.5 0 1 0-.708.707l3 3a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0 0-.707M12.999 3a.75.75 0 0 1 .743.648l.007.102v16.5a.75.75 0 0 1-1.493.102l-.007-.102V3.75a.75.75 0 0 1 .75-.75m3.745 3a.75.75 0 0 1 .743.648l.007.102v10.5a.75.75 0 0 1-1.493.102l-.007-.102V6.75a.75.75 0 0 1 .75-.75m3.507 3a.75.75 0 0 1 .743.648l.007.102v4.499a.75.75 0 0 1-1.493.102l-.007-.102V9.75a.75.75 0 0 1 .75-.75M9.254 6a.75.75 0 0 1 .743.648l.007.102v7.065a6.5 6.5 0 0 0-1.5-1.08V6.75a.75.75 0 0 1 .75-.75M5.75 9a.75.75 0 0 1 .743.648l.007.102v2.326A6.5 6.5 0 0 0 5 12.02V9.75A.75.75 0 0 1 5.75 9");
}
</style><path class="cmm5izbce"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fluent:device-eq-chevron-down-24-regular"} {...others} />);
}

export default Component;
